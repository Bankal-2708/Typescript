{
  interface apiResponse {
    id: number;
    name: string;
    age: number;
  }

  async function getData<t>(): Promise<t> {
    try {
      const response = await fetch("api/link");

      if (!response.ok) {
        throw new Error("Network is not working...");
      }
      const Data = (await response.json()) as t;
      return Data;
    } catch (Error) {
      console.log("Error", Error);
      throw Error;
    }
  }

  getData();
}
