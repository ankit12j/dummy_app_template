import { AppProvider, useAppContext } from "./context/AppContext";
import { calculateEffort } from "./utils/formulas";

function MainView() {
  const { state, dispatch } = useAppContext();

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Dummy App Template</h1>

      <nav style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <button onClick={() => dispatch({ type: "SET_TAB", payload: 0 })}>
          Step 1: Inputs
        </button>
        <button onClick={() => dispatch({ type: "SET_TAB", payload: 1 })}>
          Step 2: Results
        </button>
      </nav>

      {state.activeTab === 0 ? (
        <section>
          <div style={{ marginBottom: 16 }}>
            <label>
              Project name
              <input
                type="text"
                value={state.projectName}
                onChange={(e) =>
                  dispatch({
                    type: "SET_PROJECT_NAME",
                    payload: e.target.value,
                  })
                }
                style={{ display: "block", marginTop: 4 }}
              />
            </label>
          </div>
          <div>
            <label>
              Count
              <input
                type="number"
                value={state.count}
                onChange={(e) =>
                  dispatch({
                    type: "SET_COUNT",
                    payload: Number(e.target.value),
                  })
                }
                style={{ display: "block", marginTop: 4 }}
              />
            </label>
          </div>
        </section>
      ) : (
        <section>
          <p>Project: {state.projectName || "Untitled"}</p>
          <p>
            Estimated Effort: {calculateEffort(state.count)} hours
          </p>
        </section>
      )}
    </main>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainView />
    </AppProvider>
  );
}
