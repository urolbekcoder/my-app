import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <div className="container mt-5">
      <h2>Home Page</h2>
      <div className="row">
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 uzgar">
          <div className="box border border-3 rounded-4 p-3 bg-primary text-white">
            <h3>Foydalanuvchilar</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius
              numquam nihil dolorum alias, reprehenderit aliquam dolor quae
              beatae vero qui magnam in.
            </p>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 uzgar">
          <div className="box border border-3 rounded-4 p-3 bg-primary text-white">
            <h3>Foydalanuvchilar</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius
              numquam nihil dolorum alias, reprehenderit aliquam dolor quae
              beatae vero qui magnam in.
            </p>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 uzgar">
          <div className="box border border-3 rounded-4 p-3 bg-primary text-white">
            <h3>Foydalanuvchilar</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius
              numquam nihil dolorum alias, reprehenderit aliquam dolor quae
              beatae vero qui magnam in.
            </p>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 uzgar">
          <div className="box border border-3 rounded-4 p-3 bg-primary text-white">
            <h3>Foydalanuvchilar</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius
              numquam nihil dolorum alias, reprehenderit aliquam dolor quae
              beatae vero qui magnam in.
            </p>
          </div>
        </div>
      </div>
      {user ? (
        <p className="mt-2 text-primary">Xush kelibsiz: {user.email}</p>
      ) : (
        <>
          <p>Iltimos login qiling</p>
          <Link to="/login" className="btn btn-primary">
            Login sahifaga o‘tish
          </Link>
        </>
      )}
    </div>
  );
}

export default HomePage;
