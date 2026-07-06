interface Token {
  resource_access: {
    "<RESOURCE_NAME>": {
      roles: string[];
    };
  };
}

export default Token;
