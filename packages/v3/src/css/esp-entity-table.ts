import { css } from "lit";

export default css`
  :host {
    position: relative;
  }
  select {
    width: 100%;
    border-radius: 4px;
  }
  input[type="range"],
  input[type="text"] {
    width: calc(100% - 3rem);
    height: 0.75rem;
  }
  .range {
    text-align: center;
  }
  .entity-row {
    display: flex;
    align-items: center;
    flex-direction: row;
    transition: all 0.3s ease-out 0s;
    min-height: 40px;
    position: relative;
  }
  .entity-row.expanded {
    min-height: 240px;
  }
  .entity-row:nth-child(2n) {
    background-color: rgba(90, 90, 90, 0.1);
  }
  .entity-row iconify-icon {
    vertical-align: middle;
  }
  .entity-row > :nth-child(1) {
    flex: 0 0 40px;
    color: #44739e;
    line-height: 40px;
    text-align: center;
  }
  .entity-row > :nth-child(2) {
    flex: 1 1 40%;
    margin-left: 16px;
    margin-right: 8px;
    text-wrap: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 150px;
  }
  .entity-row > :nth-child(3) {
    flex: 1 1 50%;
    margin-right: 8px;
    margin-left: 20px;
    text-align: right;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .entity-row > :nth-child(3) > :only-child {
    margin-left: auto;
  }
  .binary_sensor_off {
    color: rgba(127, 127, 127, 0.7);
  }
  .singlebutton-row button {
    margin: auto;
    display: flex;
  }
  .climate-wrap{
    width: 100%;
    margin: 10px 0 10px 0;
  }
  .climate-row {
    width: 100%;
    display: inline-flex;
    flex-wrap: wrap;
    text-align: left;
  }
  .climate-row > select{
    width: 50%;
  }
  .climate-row > label{
    align-content: center;
    width: 150px;
  }
    
  input[type="color"]::-webkit-color-swatch-wrapper {
    padding: 0 !important;
  }

/* Cover control buttons */

.cover-buttons {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
  margin: 8px 0;
}

.cover-buttons .cover-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;

  min-width: 0;
  min-height: 60px;
  margin: 0;
  padding: 10px 4px;

  background: rgba(127, 127, 127, 0.08);
  border: 1px solid rgba(127, 127, 127, 0.4);
  border-radius: 12px;

  color: var(--primary-color, #03a9f4);
  cursor: pointer;

  text-transform: none;
  letter-spacing: normal;
  transition: all 150ms ease;
}

.cover-btn svg {
  width: 24px;
  height: 24px;

  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cover-btn span {
  font-size: 11px;
  font-weight: 500;
  color: var(--primary-text-color, inherit);
}

.cover-buttons .cover-btn:hover:not(:disabled) {
  background: rgba(3, 169, 244, 0.12);
  border-color: #03a9f4;
}

.cover-buttons .cover-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.cover-buttons .cover-btn:disabled {
  background: rgba(34, 197, 94, 0.12);
  border-color: rgba(34, 197, 94, 0.6);
  color: #22c55e;
  cursor: default;
}

.cover-buttons .cover-btn:focus-visible {
  outline: 2px solid #03a9f4;
  outline-offset: 2px;
}

/* Compact layout on smartphones */

@media (max-width: 600px) {
  .cover-buttons {
    gap: 4px;
  }

  .cover-buttons .cover-btn {
    min-height: 48px;
    padding: 8px 2px;
  }

  .cover-btn span {
    display: none;
  }
}
`;
