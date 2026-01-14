function Companies() {
  const companies = ["beneoshop", "caspio", "hypergrid", "leo trippi"];

  return (
    <section
      className="py-5 py-md-6 text-center"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FFF7E6 100%)"
      }}
    >
      <div className="container">
        <p className="text-muted mb-4 fw-semibold">
          You will be in good Company
        </p>

        <div className="row justify-content-center align-items-center g-3">
          {companies.map((c, i) => (
            <div
              key={i}
              className="col-xl-2 col-lg-2 col-md-3 col-sm-4 col-6"
            >
              <div className="fw-semibold text-secondary text-uppercase">
                {c}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Companies;