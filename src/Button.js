import PropTypes from 'prop-types';

const ActionButton = ({ text = 'Cliquez', onPress, variant = 'primary', disabled = false }) => {
  const style = {
    primary: {
      backgroundColor: '#007bff',
      color: '#fff',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.375rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.65 : 1,
    },
    secondary: {
      backgroundColor: '#6c757d',
      color: '#fff',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.375rem',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.65 : 1,
    },
  };

  const currentStyle = style[variant] || style.primary;

  const handleClick = (event) => {
    if (!disabled && onPress) {
      onPress(event);
    }
  };

  return (
    <button
      type="button"
      style={currentStyle}
      onClick={handleClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

ActionButton.propTypes = {
  text: PropTypes.string,
  onPress: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  disabled: PropTypes.bool,
};

export default ActionButton;