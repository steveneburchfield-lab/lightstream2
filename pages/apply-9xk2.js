export default function Apply() {
  async function submit(e) {
    e.preventDefault();

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
    };

    await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    alert("Form submitted successfully");
    form.reset();
  }

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Customer Details</h2>
      <form onSubmit={submit}>
        <input name="name" placeholder="Name" required /><br /><br />
        <input name="email" placeholder="Email" required /><br /><br />
        <input name="phone" placeholder="Phone" required /><br /><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
