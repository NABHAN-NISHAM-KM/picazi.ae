import { IonIcon } from "@ionic/react";
import { close } from "ionicons/icons";

export default function FrontModal({ isModal, closeModal, title, isMobile, dismissButtonTitle, children }) {

    return (
        <>
            {isModal && (
                <div
                    className="modal fade show"
                    id="exampleModal"
                    style={{ display: isModal ? "block" : "none" }}
                >
                    <form className="modal-dialog" style={{ maxWidth: '790px' }}>
                        <div className="modal-content" style={{ backgroundColor: '#181818', display: 'flex', flexDirection: isMobile? 'column' : 'row' }}>
                            <div style={{padding: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', width: isMobile? '' : '50%'}}>
                                <div style={{width: '62%'}}>
                                    <img src="/static/picaziLogo.png" alt="logo" />
                                </div>
                            </div>
                            <div style={{width: isMobile? '' : '50%'}}>
                                <div className="modal-header" style={{ borderBottom: 'none' }}>
                                    <h5 className="modal-title" id="exampleModalLabel">
                                        {title}
                                    </h5>
                                    <button
                                        onClick={() => closeModal(false)}
                                        type="button"
                                        className="close"
                                        data-dismiss="modal"
                                        aria-label="Close"
                                        style={{ border: 'none', background: 'transparent', color: '#fff', fontSize: '25px' }}
                                    >
                                        <IonIcon
                                            icon={close}
                                            role="img"
                                            className="md hydrated"
                                            aria-label="close"
                                        />
                                    </button>
                                </div>
                                <div className="modal-body">
                                    {children}
                                </div>
                                <div className="modal-footer">
                                    <button
                                        onClick={() => closeModal(false)}
                                        type="button"
                                        className="btn btn-secondary"
                                        style={{ backgroundColor: 'black' }}
                                    >
                                        {dismissButtonTitle}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            )}
        </>

    )
}
