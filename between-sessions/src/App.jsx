import { Route, Routes } from "react-router";
import Today from "./screens/Today.jsx";
import FindPebble from "./screens/FindPebble.jsx";
import GremlinScreen from "./screens/GremlinScreen.jsx";
import History from "./screens/History.jsx";
import Therapy from "./screens/Therapy.jsx";
import Settings from "./screens/Settings.jsx";
import NowHub from "./screens/now/NowHub.jsx";
import IntensityCheck from "./screens/now/IntensityCheck.jsx";
import SetWorryDown from "./screens/now/SetWorryDown.jsx";
import SitWithIt from "./screens/now/SitWithIt.jsx";
import ReachOut from "./screens/now/ReachOut.jsx";
import Evidence from "./screens/now/Evidence.jsx";
import Letters from "./screens/now/Letters.jsx";
import Ground from "./screens/now/Ground.jsx";
import HardTimeButton from "./components/HardTimeButton.jsx";
import BottomNav from "./components/BottomNav.jsx";

export default function App() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-md pb-28">
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/gremlin" element={<GremlinScreen />} />
        <Route path="/gremlin/find" element={<FindPebble />} />
        <Route path="/log" element={<History />} />
        <Route path="/therapy" element={<Therapy />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/now" element={<NowHub />} />
        <Route path="/now/check" element={<IntensityCheck />} />
        <Route path="/now/sit" element={<SitWithIt />} />
        <Route path="/now/set-down" element={<SetWorryDown />} />
        <Route path="/now/reach-out" element={<ReachOut />} />
        <Route path="/now/evidence" element={<Evidence />} />
        <Route path="/now/letters" element={<Letters />} />
        <Route path="/now/ground" element={<Ground />} />
      </Routes>
      <HardTimeButton />
      <BottomNav />
    </div>
  );
}
