import React, { useState } from 'react'
import { User, Link, Calendar, Settings } from 'react-feather';


const NotificationDD = () => {

  const [messages , setMessages] = useState([
    {
      id: 1,
      iconclass: <Link />,
      iconbg: 'warning',
      from:'John',
      title: 'Launch Admin',
      desc: 'Just see my new admin!',
      time: '9:30 AM',
    },
    {
      id: 2,
      iconclass: <Calendar />,
      iconbg: 'success',
      from:'John',
      title: 'Event Today',
      desc: 'Just a reminder that you have event.',
      time: '9:10 PM',
    },
    {
      id: 3,
      iconclass: <Settings />,
      iconbg: 'info',
      from:'John',
      title: 'Settings',
      desc: 'You can customize this template as you want.',
      time: '9:08 AM',
    },
    {
      id: 4,
      iconclass: <User />,
      iconbg: 'danger',
      from:'John',
      title: 'Check Email',
      desc: 'Just check my admin!',
      time: '9:02 AM',
    },
  ])
  const handleClearAll =(e)=>{
    e.preventDefault()
    setMessages([])
  }
  return (
    <>
      <div className="topnav-dropdown-header">
        <span className="notification-title">Notifications</span>
        <a href="" className="clear-noti" onClick={(e)=>handleClearAll(e)}>
          {" "}
          Clear All{" "}
        </a>
      </div>
      <div className="noti-content">
        <ul className="notification-list">
          {messages.map((item)=>(
                <li className="notification-message">
                <a href="activities.html">
                  <div className="media d-flex">
                    <span className="avatar flex-shrink-0">
                      <img alt="" src="assets/img/profiles/avatar-02.jpg" />
                    </span>
                    <div className="media-body flex-grow-1">
                      <p className="noti-details">
                        <span className="noti-title">{item.from}</span>{" "} {item.title}{" "}
                        <span className="noti-title">
                          {item.desc}
                        </span>
                      </p>
                      <p className="noti-time">
                        <span className="notification-time">{item.time}</span>
                      </p>
                    </div>
                  </div>
                </a>
              </li>
          ))}
        </ul>
      </div>
      <div className="topnav-dropdown-footer">
        <a href="">View all Notifications</a>
      </div>
    </>
  );
};

export default NotificationDD;
