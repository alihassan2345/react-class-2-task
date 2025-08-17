import React from "react";

const App = () => {
  const name = "Hello World";
  const obj = { name: "Hello World Object" };
  const data = ["We", "are", "United"];
  const list = [
    { name: "Hello World 1" },
    { name: "Hello World 2" },
    { name: "Hello World 3" },
  ];
  const complex = [
    { company: "XYZ", jobs: ["Javascript", "React"] },
    { company: "ABC", jobs: ["AngularJs", "Ionic"] },
  ];

  return (
    <div>
      <h1>{name} </h1>
      <h2>{obj.name}</h2>

      {data.map((item) => (
        <h1>{item}</h1>
      ))}

      {list.map((items) => (
        <h1>{items.name}</h1>
      ))}

      <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Jobs</th>
          </tr>
        </thead>
        <tbody>
          {complex.map((item, index) => (
            <tr key={index}>
              <td>{item.company}</td>
              <td>{item.jobs.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
