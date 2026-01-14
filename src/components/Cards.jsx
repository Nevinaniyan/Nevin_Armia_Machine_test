function Cards() {
  return (
    <section className="py-5" style={{ background: "#f8f9fa" }}>
      <div className="container">
        <div className="row g-4 justify-content-center">

          {/* Card 1 */}
          <div className="col-xl-5 col-lg-6 col-md-6 col-sm-12">
            <div className="p-4 p-md-5 bg-white rounded-4 shadow-sm text-center h-100">
              <h5 className="fw-semibold mb-3">
                Lorem Ipsum is simply dummy text.
              </h5>

              <p className="text-muted small mb-4">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                applications and website builders measuring dozens of completed
                projects. We build and develop mobile applications for several
                top platforms, including Android & iOS.
              </p>

              <button className="btn btn-primary px-4 py-2 rounded-3">
                View More
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-xl-5 col-lg-6 col-md-6 col-sm-12">
            <div
              className="p-4 p-md-5 text-white rounded-4 shadow-sm text-center h-100"
              style={{ background: "#1090CB" }}
            >
              <h5 className="fw-semibold mb-3">
                Lorem Ipsum is simply dummy text.
              </h5>

              <p className="opacity-75 small mb-4">
                KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                applications and website builders measuring dozens of completed
                projects. We build and develop mobile applications for several
                top platforms, including Android & iOS.
              </p>

              <button className="btn btn-light px-4 py-2 rounded-3">
                View More
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Cards;