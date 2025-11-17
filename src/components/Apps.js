import React from "react";
import styles from "./Apps.module.css";

const apps = [
  {
    name: "Autonomous Learning",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
    desc: "AI powered self-learning platform for students and professionals."
  },
  {
    name: "Autonomous Tech",
    image: "https://cdn-icons-png.flaticon.com/512/2721/2721296.png",
    desc: "Explore latest autonomous technologies and innovations."
  },
  {
    name: "Autonomous Repo",
    image: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
    desc: "Centralized repository for autonomous projects and resources."
  },
  {
    name: "Autonomous GPT",
    image: "https://cdn-icons-png.flaticon.com/512/4712/4712027.png",
    desc: "Custom GPT models for automation and smart solutions."
  },
  {
    name: "Autonomous Conferencing",
    image: "https://cdn-icons-png.flaticon.com/512/167/167755.png",
    desc: "Smart conferencing tools for seamless collaboration."
  },
  {
    name: "Autonomous and all",
    image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
    desc: "All other autonomous solutions and utilities."
  }
];

const Apps = () => {
  return (
    <div className={styles["apps-container"]}>
      <h1 className={styles["apps-title"]}>Our Autonomous Apps</h1>
      <div className={styles["apps-list"]}>
        {apps.map((app, idx) => (
          <div className={styles["app-card"]} key={idx}>
            <img src={app.image} alt={app.name} className={styles["app-image"]} />
            <div className={styles["app-name"]}>{app.name}</div>
            <div className={styles["app-desc"]}>{app.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;