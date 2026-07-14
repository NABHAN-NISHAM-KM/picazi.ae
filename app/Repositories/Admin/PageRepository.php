<?php

namespace App\Repositories\Admin;

use App\Models\Page;
use App\Repositories\SettingRepository;
use App\Repositories\Traits\ModelRepositoryTraits;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PageRepository
{
    use ModelRepositoryTraits;

    /**
     * Object model will be used to modify posts table
     */
    protected Page $model;

    /**
     * Constructor for Page repository
     */
    public function __construct(Page $page)
    {
        $this->model = $page;
    }

    /**
     * Get pages
     */
    public function paginateSearchResult($search, array $sort = []): LengthAwarePaginator
    {
        $query = $this->model->newQuery();

        if ($search) {
            $query->orWhere('title', 'like', "%$search%");
        }

        $query->orderBy($sort['column'], $sort['order']);

        return $query->paginate(30)
            ->appends(array_filter([
                'search' => $search,
                'sort' => $sort,
            ]));
    }

    /**
     * Update custom page
     */
    public function updateCustomPage(Request $request, Page $page, SettingRepository $settingRepository): void
    {
        if ($page->slug == '/'){
            $page->update([
                'title' => $request->title ?? $page->title,
                'sections' => json_encode($request->sections),
            ]);
            // update theme related data
            $settingRepository->storeThemeData($request->layouts_data);
        } else{
            $page->update([
                'title' => $request->title ?? $page->title,
                'sections' => json_encode($request->sections),
                'sections_data' => json_encode($request->sections_data),
                'is_show_breadcrumb' => $request->is_show_breadcrumb ? "1": "0",
                'breadcrumb_media_type' => $request->breadcrumb_media_type ?? 'image',
                'breadcrumb_bg' => $request->breadcrumb_image,
                'breadcrumb_video' => $request->breadcrumb_video,
                'meta_title' => $request->meta_title,
                'meta_description' => $request->meta_description,
                'meta_tags' => $request->meta_tags,
                'meta_image' => $request->meta_image,
            ]);
        }
    }

    /**
     * Update pages
     */
    public function updatePage(Request $request, Page $page, SettingRepository $settingRepository): void
    {
        $page->update([
            'title' => $request->title,
            'content' => $request->description,
            'sections' => json_encode($request->sections),
            'is_show_breadcrumb' => $request->is_show_breadcrumb ? "1": "0",
            'breadcrumb_media_type' => $request->breadcrumb_media_type ?? 'image',
            'breadcrumb_bg' => $request->breadcrumb_image,
            'breadcrumb_video' => $request->breadcrumb_video,
            'sections_data' => json_encode($request->sections_data),
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_tags' => $request->meta_tags,
            'meta_image' => $request->meta_image,
        ]);
    }

    /**
     * Upload file
     */
    public function uploadFile(Request $request): string
    {
        $path = $request->file('file')->store('pages');

        $storageFilePath = storage_path('app/public/' . $path);
        $publicStorageRoot = public_path('storage');

        // This project currently has a real `public/storage` directory instead of
        // a storage symlink, so mirror page uploads there for immediate previews.
        if (File::isDirectory($publicStorageRoot) && !is_link($publicStorageRoot)) {
            $publicFilePath = public_path('storage/' . $path);
            $publicDirectory = dirname($publicFilePath);

            if (!File::isDirectory($publicDirectory)) {
                File::makeDirectory($publicDirectory, 0755, true);
            }

            File::copy($storageFilePath, $publicFilePath);
        }

        return Storage::url($path);
    }

    /**
     * Store page
     */
    public function store(Request $request, SettingRepository $settingRepository): void
    {
        $this->model->create([
            'title' => $request->title,
            'slug' => Str::slug($request->title),
            'content' => $request->description,
            'type' => 'regular',
            'sections' => json_encode($request->sections),
            'is_show_breadcrumb' => $request->is_show_breadcrumb ? "1": "0",
            'breadcrumb_media_type' => $request->breadcrumb_media_type ?? 'image',
            'breadcrumb_bg' => $request->breadcrumb_image,
            'breadcrumb_video' => $request->breadcrumb_video,
            'sections_data' => json_encode($request->sections_data),
            'meta_title' => $request->meta_title,
            'meta_description' => $request->meta_description,
            'meta_tags' => $request->meta_tags,
            'meta_image' => $request->meta_image,
        ]);
    }

    /**
     * Bulk delete
     */
    public function bulkDelete(Request $request): void
    {
        $ids = explode(',', $request->ids);
        $this->model->whereIn('id', $ids)->where('type', '!=', 'custom')->delete();
    }
}
