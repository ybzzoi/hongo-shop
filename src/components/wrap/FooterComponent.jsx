import React from "react";
import './scss/FooterComponent.scss';
import useCustomA from "./custom/useCustomA";

export default function FooterComponent(){

    const {onClickA} = useCustomA()

    return(
        <footer id="footer">
            <div className="row row1">
                <div className="container">
                    <div className="left">
                        <span>Last Chance To Win Our Discount!</span>
                        <form>
                            <input type="email" name="userEmail2" id="userEmail2" placeholder="Enter your email..."/>
                            <button type="submit" className="submit-btn"><span>SUBSCRIBE</span> <i className="material-icons">arrow_forward</i></button>
                        </form>                    
                    </div>
                    <div className="right">
                        <span>On Social Networks</span>
                        <a href='!#' onClick={(e)=>onClickA(e, null)}><i className="icon-facebook"></i></a>
                        <a href='!#' onClick={(e)=>onClickA(e, null)}><i className="icon-twitter"></i></a>
                        <a href='!#' onClick={(e)=>onClickA(e, null)}><i className="icon-aedin"></i></a>
                        <a href='!#' onClick={(e)=>onClickA(e, null)}><i className="fa fa-instagram"></i></a>
                        <a href='!#' onClick={(e)=>onClickA(e, null)}><i className="fa fa-pinterest-p"></i></a>
                    </div>
                </div>
            </div>
            <div className="row row2">
                <div className="container">
                    <ul>
                        <li>
                            <h1>
                                <a href='!#' onClick={(e)=>onClickA(e, '/')} title="Hongo Logo">
                                    <img src="./images/footer-logo.png" alt="Hongo Logo" />
                                </a>
                            </h1>
                            <p>
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry lorem Ipsum is simply dummy text of industry lorem ipsum is simply dummy typesetting text.
                            </p>
                        </li>
                        <li>
                            <dl>
                                <dt>CATEGORIES</dt>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Women collection</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Men collection</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Child collection</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Accessories</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Leather shoes</a></dd>
                            </dl>
                        </li>
                        <li>
                            <dl>
                                <dt>CUSTOMER</dt>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Help and support</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Shipping and delivery</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Payment method</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Terms and conditions</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Privacy policy</a></dd>
                            </dl>                        
                        </li>
                        <li>
                            <dl>
                                <dt>COMPANY</dt>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>About company</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Our services</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Get the voucher</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Store locator</a></dd>
                                <dd><a href='!#' onClick={(e)=>onClickA(e, null)}>Contact us</a></dd>
                            </dl>
                        </li>
                        <li>
                            <h2>Follow us on Instagram</h2>
                            <ul>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-01"><img src="./images/infa-01.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-02"><img src="./images/infa-02.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-03"><img src="./images/infa-03.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-04"><img src="./images/infa-04.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-05"><img src="./images/infa-05.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-06"><img src="./images/infa-06.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-07"><img src="./images/infa-07.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                                <li><a href='!#' onClick={(e)=>onClickA(e, null)} title="infa-08"><img src="./images/infa-08.jpg" alt=""/><i className="fa fa-instagram"></i></a></li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="row row3">
                <div className="container">
                    <div className="left">
                        <p>&copy; 2025 HONGO is Proudly Powered by ThemeZaa</p>
                    </div>
                    <div className="right">
                        <span><img src="./images/footer-payment-icon.png" alt=""/></span>
                    </div>
                </div>
            </div>
        </footer>
    )
}