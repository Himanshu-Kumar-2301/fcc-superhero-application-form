import React, { useState } from "react";

type PowerSource =
  | "Bitten by a strange creature"
  | "Radioactive exposure"
  | "Science experiment"
  | "Alien heritage"
  | "Ancient artifact discovery"
  | "Other";

type Power =
  | "Super Strength"
  | "Super Speed"
  | "Flight"
  | "Invisibility"
  | "Telekinesis"
  | "Other";

const SuperheroForm: React.FC = () => {
  const [heroName, setHeroName] = useState<string>("");
  const [realName, setRealName] = useState<string>("");
  const [powerSource, setPowerSource] = useState<PowerSource | "">("");
  const [powers, setPowers] = useState<Power[]>([]);

  const powerSourceOptions: string[] = [
    "Bitten by a strange creature",
    "Radioactive exposure",
    "Science experiment",
    "Alien heritage",
    "Ancient artifact discovery",
    "Other",
  ];

  const powersOptions: string[] = [
    "Super Strength",
    "Super Speed",
    "Flight",
    "Invisibility",
    "Telekinesis",
    "Other",
  ];

  const handlePowersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setPowers(
      checked ? [...powers, value as Power] : powers.filter((p) => p !== value),
    );
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Form Submitted");
  };

  return (
    <div className="form-wrap">
      <h2>Superhero Application Form</h2>
      <p>Please complete all fields</p>
      <form method="post" onSubmit={handleSubmit}>
        <div className="section">
          <label>
            Hero Name{" "}
            <input
              type="text"
              value={heroName}
              onChange={(e) => setHeroName(e.target.value)}
            />
          </label>
          <label>
            Real Name{" "}
            <input
              type="password"
              value={realName}
              onChange={(e) => setRealName(e.target.value)}
            />
          </label>
        </div>
        <label className="section column">
          How did you get your powers?
          <select
            value={powerSource}
            onChange={(e) => setPowerSource(e.target.value as PowerSource)}
          >
            <option value="">Select one</option>
            {powerSourceOptions.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </label>
        <label className="section column">
          List your powers (select all that apply):
          {powersOptions.map((power) => (
            <label key={power}>
              <input
                type="checkbox"
                value={power}
                checked={powers.includes(power as Power)}
                onChange={handlePowersChange}
              />
              <span>{power}</span>
            </label>
          ))}
        </label>
        <button
          className="submit-btn"
          type="submit"
          disabled={
            !heroName || !realName || !powerSource || powers.length === 0
          }
        >
          Join the League
        </button>
      </form>
    </div>
  );
};

export default SuperheroForm;
