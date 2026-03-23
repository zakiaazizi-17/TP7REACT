import { render, screen } from '@testing-library/react';
import WelcomeMessage from './Greeting'; // le fichier reste Greeting.js

test('devrait afficher le message de bienvenue avec le nom fourni', () => {
  render(<WelcomeMessage username="zakia" />);
  const message = screen.getByText(' Bienvenue, zakia !');
  expect(message).toBeInTheDocument();
});

test('devrait utiliser le nom par défaut si aucun username n’est fourni', () => {
  render(<WelcomeMessage />);
  const message = screen.getByText(' Bienvenue, Visiteur !');
  expect(message).toBeInTheDocument();
});