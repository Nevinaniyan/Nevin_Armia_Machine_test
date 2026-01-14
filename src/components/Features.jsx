import feature1 from "../assets/features_pic_1.png";
import feature2 from "../assets/features_image_2.png";
import feature3 from "../assets/features_image_3.png";

import { Smile } from "lucide-react";

function Features() {
  return (
    <section className="py-5 bg-white">
      <div className="container">

        <div className="text-center mb-5">
          <h4 className="fw-semibold">Lorem Ipsum is simply dummy text of the printing.</h4>
          <p className="text-muted small">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            <br className="d-none d-md-block" />
            Lorem Ipsum has been the industry's
          </p>
        </div>

        {/* Feature 1 */}
        <div className="row align-items-center mb-5">
          <div className="col-md-5">
            <div className="d-flex gap-3">
            <div
            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
            style={{ 
                width: 40, 
                height: 40, 
                background: "#E9FFD9", 
                color: "#3CB043" 
            }}
            >
            <Smile size={20} />
            </div>
              <div>
                <p className="fw-semibold small mb-1">Lorem ipsum is simply dummy text</p>
                <h6 className="fw-semibold text-primary">
                  Lorem Ipsum is simply dummy text of the printing.
                </h6>
                <p className="text-muted small mb-0">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                  applications and website builders measuring dozens of completed
                  projects.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-7 text-center mt-4 mt-md-0">
            <img src={feature1} alt="Feature 1" className="img-fluid" />
          </div>
        </div>

        {/* Feature 2 */}
        <div className="row align-items-center mb-5 flex-md-row-reverse">
          <div className="col-md-5">
            <div className="d-flex gap-3">
            <div
                className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                style={{ 
                    width: 40, 
                    height: 40, 
                    background: "#E9F1FF", 
                    color: "#4A6CF7" 
                }}
                >
                <Smile size={20} />
             </div>
              <div>
                <p className="fw-semibold small mb-1">Lorem ipsum is simply dummy text</p>
                <h6 className="fw-semibold text-primary">
                  Lorem Ipsum is simply dummy text of the printing.
                </h6>
                <p className="text-muted small mb-0">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                  applications and website builders measuring dozens of completed
                  projects.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-7 text-center mt-4 mt-md-0">
            <img src={feature2} alt="Feature 2" className="img-fluid" />
          </div>
        </div>

        {/* Feature 3 */}
        <div className="row align-items-center">
          <div className="col-md-5">
            <div className="d-flex gap-3">
            <div
            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
            style={{ 
                width: 40, 
                height: 40, 
                background: "#F3E8FF", 
                color: "#8B5CF6" 
            }}
            >
            <Smile size={20} />
            </div>
              <div>
                <p className="fw-semibold small mb-1">Lorem ipsum is simply dummy text</p>
                <h6 className="fw-semibold text-primary">
                  Lorem Ipsum is simply dummy text of the printing.
                </h6>
                <p className="text-muted small mb-0">
                  KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                  applications and website builders measuring dozens of completed
                  projects.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-7 text-center mt-4 mt-md-0">
            <img src={feature3} alt="Feature 3" className="img-fluid" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Features;