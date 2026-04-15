import { AppRoutes } from "./router/AppRoutes.jsx";
import { Toaster, toast } from "react-hot-toast"

function App() {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "inherit",
            fontWeight: 600,
            fontSize: "Irem",
            borderRadius: "8px",

          }
        }}
      />

      <button onClick={() => { toast("Hola chicas 🙋‍♂️👋🤟💅") }}
        sytle={{ margin: "20px" }}>
        mensaje
      </button>

      <AppRoutes />
    </>
  )
}

export default App;
