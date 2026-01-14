import heroImage from "../assets/hero_section_image.png";
function Hero() {
  return (
    <section
      className="position-relative overflow-hidden py-5"
      style={{
        background: "linear-gradient(180deg, #EAF6FB 0%, #FFFFFF 100%)"
      }}
    >
      <div
        className="position-absolute"
        style={{
          width: 175,
          height: 431,
          right: -150,
          top: "50%",
          transform: "translateY(-50%)",
          background: "#1090CB",
          borderRadius: "70%"
        }}
      />

      <div
        className="position-absolute"
        style={{
          width: 251,
          height: 231,
          left: -150,
          bottom: -120,
          background: "#08D3BB",
          transform: "rotate(59.71deg)",
          borderRadius: "50%"
        }}
      />

      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="fw-bold lh-sm">
              Experienced <span className="text-primary">mobile and web</span>
              <br />
              applications and website
              <br />
              builders measuring.
            </h1>
            <p className="text-muted mt-3">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects.
            </p>
            <div className="mt-4">
              <button className="btn btn-primary px-4 me-3">Contact us</button>
              <button className="btn btn-outline-primary px-4">View more</button>
            </div>
          </div>

          <div className="col-md-6 text-center">
            <div className="rounded-4 p-5 d-inline-block">
                <img
                src={heroImage}
                alt="Hero Illustration"
                className="img-fluid rounded-4"
                style={{ maxWidth: 280 }}
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;