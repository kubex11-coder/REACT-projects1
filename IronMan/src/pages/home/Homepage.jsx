import { Link } from "react-router-dom";
import { FaRunning, FaSwimmer, FaDumbbell, FaUtensils } from "react-icons/fa";
import { useAuth } from "../../auth/AuthContext";
import { usePlanMeta } from "../../plans/PlansContext";
import EditableText from "../../components/EditableText";
import runImg from "../../images/run.jpg";
import swimImg from "../../images/swim.jpg";
import fitkoImg from "../../images/fitko.jpg";
import foodImg from "../../images/food.jpg";
import "./homepage.css";

const tiles = [
  { title: "RUN", icon: FaRunning, href: "/run", image: runImg },
  { title: "SWIM", icon: FaSwimmer, href: "/swim", image: swimImg, position: "top" },
  { title: "FITKO", icon: FaDumbbell, href: "/fitko", image: fitkoImg },
  { title: "FOOD", icon: FaUtensils, href: "/food", image: foodImg },
];

function Homepage() {
  const { user } = useAuth();
  const [meta, updateMeta] = usePlanMeta("home");
  const period = meta.period || "";

  return (
    <main className="home">
      {user && (
        <div className="home__period">
          <span className="home__period-label">Období:</span>
          <EditableText
            value={period}
            original={period}
            placeholder="doplň období"
            className="home__period-value"
            onSave={(text) => updateMeta("period", text || null)}
          />
        </div>
      )}
      <div className="home__tiles">
        {tiles.map(({ title, icon: Icon, href, image, position }) => (
          <Link key={title} to={href} className="tile">
            {image && (
              <img
                src={image}
                alt=""
                className="tile__bg"
                style={{ objectPosition: position }}
              />
            )}
            <Icon className="tile__icon" />
            <h2 className="tile__title">{title}</h2>
          </Link>
        ))}
      </div>
      {user && (
        <Link to="/historie" className="home__history">
          Historie výsledků
        </Link>
      )}
    </main>
  );
}

export default Homepage;
