import About from "./about";
import Skills from "./skills";
import Projects from "./projects";
import Experience from "./experience";
import Certificates from "./certificates";
import Contact from "./contact";
import Hero from "./hero";

export default function Home() {
    return (
        <>
            {/* Standard Meta Tags */}
            <title>Gokulraj | MERN Stack and Cloud Engineer</title>
            <meta name="description" content="Portfolio of Gokulraj, a Full-Stack MERN and AWS Cloud Engineer specializing in modern, high-performance web applications." />
            <meta name="keywords" content="Gokulraj, MERN Stack and Cloud Engineer, AWS Cloud Engineer, DevOps, Terraform, React, Tamil Nadu" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://egokulraj.in" />
            <meta property="og:title" content="Gokulraj | MERN Stack and Cloud Engineer" />
            <meta property="og:description" content="Explore selected projects and technical expertise in React, Node.js, and modern web architecture." />
            <meta property="og:image" content="https://egokulraj.inog-image.png" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content="https://egokulraj.in" />
            <meta property="twitter:title" content="Gokulraj | MERN Stack and Cloud Engineer" />
            <meta property="twitter:description" content="Full-Stack and cloud engineer focused on building neat and professional web experiences." />

            <div>
                <section id="home"><Hero /></section>
                <section id="about"><About /></section>
                <section id="experience"><Experience /></section>
                <section id="certificates"><Certificates /> </section>
                <section id="skills"><Skills /></section>
                <section id="projects"><Projects /></section>
                <section id="contact"><Contact /></section>
            </div>
        </>
    )
}