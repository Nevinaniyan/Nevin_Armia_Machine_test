function Subscribe() {
  return (
    <section
      className="py-5 py-md-6"
      style={{ background: "linear-gradient(180deg, #EAF6FB 0%, #F5FBFE 100%)" }}
    >
      <div className="container text-center">

        <h5 className="fw-semibold mb-5">
          Lorem Ipsum is simply dummy text of the printing.
        </h5>

        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-7 col-md-8 col-sm-10 col-12">

            <div className="d-flex flex-column flex-sm-row gap-3">

              <input
                className="form-control rounded-3 px-4 py-3"
                placeholder="Enter your email"
              />

              <button className="btn btn-dark px-5 py-3 rounded-3">
                SUBSCRIBE
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Subscribe;