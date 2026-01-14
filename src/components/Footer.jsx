function Footer() {
  return (
    <footer className="py-5 bg-white border-top">
      <div className="container">

        <div className="row gy-4 mb-4">

          {/* Logo + Description */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-bold text-primary">LOGO</h6>
            <p className="text-muted small mb-2">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="text-muted small mb-0">@lorem</p>
          </div>

          {/* About */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-semibold">About us</h6>
            <ul className="list-unstyled small mb-0">
              <li>Lorem</li>
              <li>Portfolio</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-semibold">Contact us</h6>
            <p className="small mb-1">
              Lorem Ipsum is simply dummy text of the printing industry.
            </p>
            <p className="small mb-0">+908 89097 890</p>
          </div>

        </div>

        <p className="text-center text-muted small mb-0">
          Copyright © 2021 Lorem All rights Reserved
        </p>

      </div>
    </footer>
  );
}

export default Footer;