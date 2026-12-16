export default function Field({ id, label, error, hint, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? <p className="field-msg error" id={`${id}-msg`} role="alert">{error}</p> : hint ? <p className="field-msg" id={`${id}-msg`}>{hint}</p> : null}
    </div>
  );
}
