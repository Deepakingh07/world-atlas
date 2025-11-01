export const Contact = () => {
  const handleFormSubmit = (FormData) => {
    const FormInputData = Object.fromEntries(FormData.entries());
    console.log(FormInputData);
  };
  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
          <input
            type="text"
            required
            autoComplete="false"
            placeholder="Enter Your Name"
            name="username"
          />

          <input
            type="email"
            className="form-control"
            placeholder="Enter Your email"
            name="email"
            required
            autoComplete="flase"
          />
          <textarea
            className="form-control"
            rows="6"
            placeholder="Enter Your message"
            required
            autoComplete="off"
            name="message"
          ></textarea>
          <button type="submit" value="send" className="">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
