"use client";

const ContactForm = () => {
  return (
    <form
      id="contact"
      className="space-y-6"
    >

      {/* Updated Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="
            w-full
            bg-white/5
            border
            border-white/10
            rounded-2xl
            px-6
            py-4
            outline-none
            focus:border-purple-500
          "
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="
            w-full
            bg-white/5
            border
            border-white/10
            rounded-2xl
            px-6
            py-4
            outline-none
            focus:border-purple-500
          "
        />

      </div>

      {/* Company */}
      <input
        type="text"
        name="company"
        placeholder="Company Name"
        className="
          w-full
          bg-white/5
          border
          border-white/10
          rounded-2xl
          px-6
          py-4
          outline-none
          focus:border-purple-500
        "
      />

      {/* Message */}
      <textarea
        name="message"
        placeholder="Your Message"
        rows={6}
        className="
          w-full
          bg-white/5
          border
          border-white/10
          rounded-2xl
          px-6
          py-4
          outline-none
          focus:border-purple-500
        "
      />

      {/* Button */}
      <button
        type="submit"
        className="
          w-full
          bg-gradient-to-r
          from-purple-600
          to-orange-500
          py-4
          rounded-2xl
          font-semibold
          hover:scale-[1.02]
          transition
        "
      >
        Send Message
      </button>

    </form>
  );
};

export default ContactForm;