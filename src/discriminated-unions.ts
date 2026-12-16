type RequestState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string }
  | { status: "cancelled"}
  ;

const loadingObject: RequestState = {
  status: "loading",
};

const cancelledObject: RequestState ={
    status: "cancelled"
};

const successObject: RequestState = {
  status: "success",
  data: ["JS", "React"],
};

const errorObject: RequestState = {
  status: "error",
  message: "Unable to load data",
};

function assertNever(value: never) : never {
    throw new Error(`Unexpected state: ${value}`);
}
function handleRequest(state: RequestState) {
  switch (state.status) {
    case "loading":
      console.log("Loading...");
      break;
    case "success":
      console.log(state.data);
      break;
    case "error":
      console.log(state.message);
      break;
    case "cancelled":
        console.log("Cancelled!");
        break;
    default:
        assertNever(state)
  }
}

handleRequest(loadingObject);
handleRequest(successObject);
handleRequest(errorObject);
handleRequest(cancelledObject);