import { useState } from "react";
import StudentDashboard from "./StudentDashboard";
function App() {

  function Welcome() {
    return <h1>Welcome to Transflower</h1>;
}
    const [visible, setVisible] = useState(true);
    return (
        <div>
          {/* initial rendering. */}
          <Welcome/>
            <button onClick={() => setVisible(prev => !prev)}>
                Show / Hide Dashboard
            </button>
            {/* //unmounting || mounting */}
            {visible && <StudentDashboard />}

        </div>
    );
}
export default App;