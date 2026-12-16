type RequestState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

const loadingObject: RequestState = {
  status: "loading",
};

const successObject: RequestState = {
  status: "success",
  data: ["JS", "React"],
};

const errorObject: RequestState = {
  status: "error",
  message: "Unable to load data",
};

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
  }
}

handleRequest(loadingObject);
handleRequest(successObject);
handleRequest(errorObject);