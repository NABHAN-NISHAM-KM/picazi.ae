import Div from "@/Frontend/Components/Div";
import Spacing from "@/Frontend/Components/Spacing";
import { Icon } from "@iconify/react";
import { useForm, usePage } from "@inertiajs/react";
import { useSelector } from "react-redux";

export default function ContactForm() {
    const { flash, services = [] } = usePage().props
    const contactSection = useSelector((state) => state.homePage.contact_section)

    // Use the same services shown in the navbar (menu items of type "Service"),
    // so the Project Type options always stay in sync with the header menu.
    const menuServices = (window.menus?.main_menu || []).filter(
        (item) => item.type === "Service"
    )
    const projectTypes = menuServices.length
        ? menuServices.map((item) => ({ id: item.id, title: item.name }))
        : services
    const { data, setData, errors, post, reset, processing } = useForm({
        name: "",
        email: "",
        project_type: "",
        mobile_number: "",
        message: ""
    })

    // handle submit
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('contact'), {
            preserveScroll: true,
            onSuccess: () => {
                reset()
                window.location.href = "https://www.picazi.ae/thank-you";
            }
        })
    }
    return (
        <div>
            <form onSubmit={handleSubmit} className="row">
                <Div className="col-sm-6">
                    <label className="cs-primary_color">Full Name*</label>
                    <input onChange={(e) => setData('name', e.target.value)} value={data.name} type="text" className="cs-form_field" />
                    {errors.name && <span className="text-danger">{errors.name}</span>}
                    <Spacing lg="20" md="20" />
                </Div>
                <Div className="col-sm-6">
                    <label className="cs-primary_color">Email*</label>
                    <input onChange={(e) => setData('email', e.target.value)} value={data.email} type="text" className="cs-form_field" />
                    {errors.email && <span className="text-danger">{errors.email}</span>}
                    <Spacing lg="20" md="20" />
                </Div>
                <Div className="col-sm-6">
                    <label className="cs-primary_color">Project Type*</label>
                    <select onChange={(e) => setData('project_type', e.target.value)} value={data.project_type} className="cs-form_field cs-form_select">
                        <option value="">Select a service</option>
                        {projectTypes?.map((service) => (
                            <option key={service.id} value={service.title}>{service.title}</option>
                        ))}
                    </select>
                    {errors.project_type && <span className="text-danger">{errors.project_type}</span>}
                    <Spacing lg="20" md="20" />
                </Div>
                <Div className="col-sm-6">
                    <label className="cs-primary_color">Mobile*</label>
                    <input type="text" onChange={(e) => setData('mobile_number', e.target.value)} value={data.mobile_number} className="cs-form_field" />
                    {errors.mobile_number && <span className="text-danger">{errors.mobile_number}</span>}
                    <Spacing lg="20" md="20" />
                </Div>
                <Div className="col-sm-12">
                    <label className="cs-primary_color">Message*</label>
                    <textarea
                        cols="30"
                        rows="7"
                        className="cs-form_field"
                        onChange={(e) => setData('message', e.target.value)} value={data.message}
                    ></textarea>
                    {errors.message && <span className="text-danger">{errors.message}</span>}
                    <Spacing lg="25" md="25" />
                </Div>
                <Div className="col-sm-12">
                    <button disabled={processing} className="cs-btn cs-style1">
                        <span>{contactSection.action_button_text}</span>
                        <Icon icon="bi:arrow-right" />
                    </button>
                </Div>
            </form>
        </div>
    )
}
