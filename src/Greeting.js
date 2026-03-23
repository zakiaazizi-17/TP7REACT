import PropTypes from 'prop-types';

const WelcomeMessage = ({ username = 'Visiteur' }) => {
  return (
    <div className="salutation">
      <h1 style={{ color: '#2c3e50', fontSize: '2rem' }}>
        👋 Bienvenue, {username} !
      </h1>
    </div>
  );
};

WelcomeMessage.propTypes = {
  username: PropTypes.string,
};

export default WelcomeMessage;