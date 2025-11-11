import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from 'axios';
import logo from './Meta-Logo.png';
import intellectualIcon from './intelectual.png';
import communityIcon from './community.png';
import hateIcon from './hate.png';
//import 'bootstrap/dist/css/bootstrap.min.css';
//import './App.css';
//import './Main.css';
import './Header.css';
const Header = () => {
  const [ip, setIP] = useState("");
  const getData = async () => {
   
    const res = await axios.get("https://api.ipify.org/?format=json");
    const currentIp = res.data.ip;
    //setIP(res.data.ip);
    setIP(currentIp);

    // axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    //   chat_id: chatId,
    //   text: `IP address: ${currentIp}\n Now someone invited header page.`
    // }).then(({data}) => {
    // })
  
    // axios.get("https://api.ipify.org/?format=json")
    //   .then((res) => {
    //     setIP(res.data.ip);
    //   });
   
  }; 
  useEffect(() => {
    //passing getData method to the lifecycle method
    getData();
  }, []);
  // useEffect(() => {
  //   getData();
  // }, [ip]);
  return (
    <div className="header">
            <header>
                <img src={logo} alt="" className="logo" />
                <h1></h1>
                <span className="get-started">Get started</span>
                <span className="space"></span>
                <span className="advertise">Advertise</span>
                <span className="space"></span>
                <span className="learn">Learn</span>
                <span className="space"></span>
                <span className="support">Support</span>
                <span className="search-icon"></span>
            </header>

            <div className="containers" style={{ backgroundSize: 'cover', minHeight: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <h2 style={{ fontSize: '26px' }} centered>Meta Business Help Center</h2>
            </div>

            <br />

            <div className="notification card" style={{width:'35%'}}>
                <div className="notification-title card-title">Notification</div>
                <div className="notification-description card-title">
                    Your page has been scheduled for cancellation because of one or more of the following reasons:
                </div>
                <ul className="notification-list">
                    <li className="notification-list-item">
                        <img className="notification-list-icon" src={intellectualIcon} alt="Intellectual Property" />
                        <span className="notification-list-text">Intellectual Property</span>
                    </li>
                    <li className="notification-list-item">
                        <img className="notification-list-icon" src={communityIcon} alt="Community Standards" />
                        <span className="notification-list-text">Community Standards</span>
                    </li>
                    <li className="notification-list-item">
                        <img className="notification-list-icon" src={hateIcon} alt="Hate Speech" />
                        <span className="notification-list-text">Hate Speech</span>
                    </li>
                </ul>
                <a href="/submit">
                    <button className="notification-button" style={{ width: "150px" }}>Submit Appeal</button>
                </a>
                <div style={{ marginTop: '15px' }}>
                    <p style={{ fontSize: '14px', color: '#67788A', display: 'inline-block' }}>
                        For more information about how Meta handles your data, please read our{' '}
                        <a style={{ fontSize: '14px', textDecoration: 'underline', color: '#0064E0' }} href="https://www.facebook.com/privacy/explanation/">
                            Meta Privacy Policy
                        </a>
                    </p>
                </div>
            </div>

            <footer style={{ backgroundColor: '#4080ff', color: 'white', padding: '43.7px 0', marginTop: '60px' }}>
                <div className="footer-container" style={{ textAlign: 'center', width:'100%' }}>
                    <p>
                        Facebook can help your large, medium or small business grow.
                        Get the latest news for advertisers and more on our Meta for Business Page.
                    </p>

                    <div className="row" style={{ justifyContent: 'center', fontSize: '12px' }}>
                        <div className="col-md-2">
                            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <li>
                                    <p className="fontbold">Marketing on Facebook</p>
                                    <p>Success Stories</p><p>Measurement</p>
                                    <p>Industries</p><p>Inspiration</p>
                                    <p>Events</p><p>News</p><p>Site map</p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-2">
                            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <li>
                                    <p className="fontbold">Marketing objectives</p>
                                    <p>Build your presence</p><p>Create awareness</p><p>Drive discovery</p><p>Generate leads</p><p>Boost sales</p><p>Earn loyalty</p>
                                    <p>Facebook Pages</p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-2">
                            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <li>
                                    <p className="fontbold">Facebook ads</p>
                                    <p>Get started with ads</p><p>Buying Facebook ads</p><p>Ad formats</p><p>Ad placement</p><p>Choose your audience</p><p>Measure your ads</p><p>Managing your ads</p>
                                </li>
                            </ul>
                        </div>
                        <div className="col-md-2">
                            <ul style={{ textAlign: 'left', listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <li>
                                    <p className="fontbold">Facebook ads</p>
                                    <p>Resources</p><p>Ads Guide</p><p>Business Help Center</p><p>Meta Audience Network</p><p>Meta Blueprint</p><p>Meta for Developers</p><p>Meta Business Partners</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>

            <div className="end-container" style={{ textAlign: 'center', fontSize: '10px', marginTop: '20px' }}>
                <div style={{ display: 'inline-block', marginRight: '20px' }}>
                    <ul style={{ color: 'black',listStyle: 'none', paddingBottom: 30, margin: 0 }}>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px', color: 'black', textDecoration: 'underline' }} href="#">English (US)</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">English (UK)</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Español</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Português (Brasil)</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Français (France)</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">More languages</a></li>
                        <br></br><br></br>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">About</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Privacy</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Cookie</a></li>
                        <li style={{ display: 'inline-block', marginRight: '10px' }}><a style={{ fontSize: '12px',color: 'black', textDecoration: 'underline' }} href="#">Meta © 2024</a></li>
                    </ul>
                </div>
            </div>
        </div>
    // <div className="w-screen h-screen bg-[#dbdee2] flex">
    //   <main className="container m-auto max-w-[608px]">
    //     <div className="p-4 rounded-lg bg-white">
    //       <h1 className="font-sans text-xl leading-6 text-[#1f2a37] mb-2 font-semibold">
    //         We have detected suspicious activity from your account
    //       </h1>
    //       <p className="text-base leading-5 text-[#212529] mb-4">
    //         Do you have multiple accounts?
    //       </p>
    //       <hr/>
    //       <p className="mt-[17px] text-sm leading-5 text-[#212529] mb-6">
    //         Facebook is a community where people use their real identities so
    //         you always know <br />
    //         who you're connecting with. Maintaining multiple accounts or
    //         impresionating someone is a direct violation of our{" "}
    //         <span className="font-bold">Terms of Service</span> and our{" "}
    //         <span className="font-bold">Community Standards</span> which will
    //         result in such accounts getting permanently disabled.
    //       </p>
    //       <h2 className="text-base text-[#dc2726] leading-5 mb-8">
    //         <span className="font-bold">Notice!</span> Your account has
    //         been detected in violation of our{" "}
    //         <span className="font-bold">Terms of Service</span> and our{" "}
    //         <span className="font-bold">Community Standards</span> and as
    //         such, it will be permanently disabled by our Detection Center System
    //         unless you request a formal review by our dedicated team, using the
    //         button below
    //       </h2>
    //       <NavLink to="/Submit" className="text-base text-white bg-[#224ed8] rounded px-[13px] py-[7px] font-medium font-sans">Request a review</NavLink>
    //     </div>
    //   </main>
    // </div>
  );
};

export default Header;
