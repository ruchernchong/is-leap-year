"use client";

import type React from "react";
import { useState } from "react";

const REPO_ISSUES = "https://github.com/ruchernchong/is-leap-year/issues/new";
const TOPICS = [
  "A question about the API",
  "Enterprise plans",
  "I think you got a year wrong",
  "Something else",
];

const field =
  "w-full min-w-0 rounded-md border border-line-strong bg-raised px-4 py-3 text-[17px]";

/** Opens a pre-filled GitHub issue; nothing is sent from this page. */
export const ContactForm = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams({
      title: `[${topic}] ${title}`.trim(),
      body: message,
    });
    window.open(`${REPO_ISSUES}?${params}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      className="border-line bg-raised flex flex-col gap-5 rounded-lg border p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-topic" className="text-sm font-semibold">
          Topic
        </label>
        <select
          id="contact-topic"
          className={field}
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
        >
          {TOPICS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-title" className="text-sm font-semibold">
          Subject
        </label>
        <input
          id="contact-title"
          className={field}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          className={`${field} resize-y`}
          placeholder="Tell us which year is bothering you."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="bg-ink text-surface hover:bg-ink-hover active:bg-ink-pressed inline-flex min-h-11 cursor-pointer items-center rounded-md px-6 text-[15px] font-semibold motion-safe:transition-colors"
        >
          Continue on GitHub
        </button>
        <span className="text-muted text-sm">
          Opens a pre-filled issue in a new tab.
        </span>
      </div>
    </form>
  );
};
