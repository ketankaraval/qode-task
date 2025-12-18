import React from 'react'
import Link from '../../assets/img/icons/link.svg'

const SuperAdminDashboard = () => {
    return (

        <div className="page-wrapper">
            <div className="content">
                <h1 className="page-title">Home</h1>

                <div className=" home-cards">
                    {/* <div className="col-lg-4 col-sm-6 col-12 "> */}
                    {/* <div className="dash-widget"> */}
                    <div className="info-card">
                        <div className="card-header">
                            <div className="card-title">Get Started</div>

                            <a href="/" className="card-link">
                                <img
                                    src={Link}
                                    alt="Navigate"
                                    className="card-link-icon"
                                />
                            </a>
                        </div>                        <p className='card-text'>Read our getting started guide to get the most out of your Capitalmind subscription.</p>
                    </div>
                    {/* </div> */}
                    {/* </div> */}
                    {/* <div className="col-lg-4 col-sm-6 col-12">
                        <div className="dash-widget dash1"> */}
                    <div className="info-card">
                        <div className="card-header">
                            <div className="card-title">Community</div>

                            <a href="/" className="card-link">
                                <img
                                    src={Link}
                                    alt="Navigate"
                                    className="card-link-icon"
                                />
                            </a>
                        </div>

                        <p className='card-text'>Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers.</p>
                    </div>
                    {/* </div>
                    </div>
                    <div className="col-lg-4 col-sm-6 col-12">
                        <div className="dash-widget dash2"> */}
                    <div className="info-card">
                        <div className="card-header">
                            <div className="card-title">Visit Website</div>

                            <a href="/" className="card-link">
                                <img
                                    src={Link}
                                    alt="Navigate"
                                    className="card-link-icon"
                                />
                            </a>
                        </div>
                        <p className='card-text'>Keep up with our latest content on our website.</p>
                    </div>
                    {/* </div>
                    </div> */}

                </div>
                <h2 className="section-title">Latest Posts</h2>

                <div className="posts-grid">

                    <div className="post-card">
                        <span className="post-date">Apr 18, 2024</span>
                        <h3 className="post-title">
                            CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund
                        </h3>
                        <p className="post-desc">
                            We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>

                    <div className="post-card">
                        <span className="post-date">Apr 05, 2024</span>
                        <h3 className="post-title">
                            Craftsman Automation: Poised for Growth Amid Temporary Headwinds
                        </h3>
                        <p className="post-desc">
                            Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>

                    <div className="post-card">
                        <span className="post-date">Apr 03, 2024</span>
                        <h3 className="post-title">
                            The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review
                        </h3>
                        <p className="post-desc">
                            FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty’s 29%...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>

                    <div className="post-card">
                        <span className="post-date">Mar 27, 2024</span>
                        <h3 className="post-title">
                            A Small CAD for India, Yet Again
                        </h3>
                        <p className="post-desc">
                            Yet again, India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023)...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>
                    <div className="post-card">
                        <span className="post-date">Mar 27, 2024</span>
                        <h3 className="post-title">
                            A Small CAD for India, Yet Again
                        </h3>
                        <p className="post-desc">
                            Yet again, India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023)...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>
                    <div className="post-card">
                        <span className="post-date">Mar 27, 2024</span>
                        <h3 className="post-title">
                            A Small CAD for India, Yet Again
                        </h3>
                        <p className="post-desc">
                            Yet again, India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023)...
                        </p>
                        <a href="#" className="post-link">Read full post</a>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default SuperAdminDashboard