import React, { useState } from "react";
import Layout from "../components/Layout";
import Router from "next/router";

const Draft: React.FC = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false); // เพิ่ม loading state
  // const submitData = async (e: React.SyntheticEvent) => {
  //   e.preventDefault();
  //   try {
  //     const body = { title, content };
  //     await fetch('/api/post', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(body),
  //     });
  //     // await Router.push('/drafts');
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const submitData = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    // Debug logs
    console.log("Title:", title);
    console.log("Content:", content);
    console.log("Title length:", title.length);
    console.log("Content length:", content.length);

    const body = { title, content };
    console.log("Body to send:", body);
    console.log("Body JSON:", JSON.stringify(body));

    try {
      const body = { title, content };
      const response = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      // เพิ่มการจัดการ response
      if (!response.ok) {
        const error = await response.json();
        console.error("API Error:", error);
        alert(`Error: ${error.error || "Something went wrong"}`);
        return;
      }

      const result = await response.json();
      console.log("Post created successfully:", result);

      // Redirect หลังสำเร็จ
      await Router.push("/drafts");
    } catch (error) {
      console.error("Network Error:", error);
      alert(`Failed to create post: ${error.message}`);
    } finally {
      setIsSubmitting(false); // จบ loading
    }
  };

  return (
    <Layout>
      <div>
        <form onSubmit={submitData}>
          <h1>New Draft</h1>
          <input
            autoFocus
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            type="text"
            value={title}
          />
          <textarea
            cols={50}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            rows={8}
            value={content}
          />
          <input disabled={!content || !title} type="submit" value="Create" />
          <a className="back" href="#" onClick={() => Router.push("/")}>
            or Cancel
          </a>
        </form>
      </div>
      <style jsx>{`
        .page {
          background: var(--geist-background);
          padding: 3rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        input[type="text"],
        textarea {
          width: 100%;
          padding: 0.5rem;
          margin: 0.5rem 0;
          border-radius: 0.25rem;
          border: 0.125rem solid rgba(0, 0, 0, 0.2);
        }

        input[type="submit"] {
          background: #ececec;
          border: 0;
          padding: 1rem 2rem;
        }

        .back {
          margin-left: 1rem;
        }
      `}</style>
    </Layout>
  );
};

export default Draft;
