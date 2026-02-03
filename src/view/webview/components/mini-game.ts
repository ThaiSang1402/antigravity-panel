/**
 * MiniGame - Simple clicker game for a quick break
 */

import { LitElement, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('mini-game')
export class MiniGame extends LitElement {
  @state()
  private _score = 0;

  @state()
  private _best = 0;

  @state()
  private _timeLeft = 15;

  @state()
  private _isRunning = false;

  @state()
  private _targetX = 50;

  @state()
  private _targetY = 50;

  private _timerId: number | null = null;
  private _moveId: number | null = null;

  createRenderRoot() { return this; }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._stopGame();
  }

  private _startGame(): void {
    this._stopGame();
    this._score = 0;
    this._timeLeft = 15;
    this._isRunning = true;
    this._moveTarget();

    this._timerId = window.setInterval(() => {
      this._timeLeft -= 1;
      if (this._timeLeft <= 0) {
        this._timeLeft = 0;
        this._endGame();
      }
    }, 1000);

    this._moveId = window.setInterval(() => this._moveTarget(), 700);
  }

  private _endGame(): void {
    this._isRunning = false;
    this._best = Math.max(this._best, this._score);
    this._stopGame();
  }

  private _stopGame(): void {
    if (this._timerId !== null) {
      window.clearInterval(this._timerId);
      this._timerId = null;
    }
    if (this._moveId !== null) {
      window.clearInterval(this._moveId);
      this._moveId = null;
    }
  }

  private _moveTarget(): void {
    const padding = 10;
    this._targetX = Math.floor(Math.random() * (100 - padding * 2)) + padding;
    this._targetY = Math.floor(Math.random() * (100 - padding * 2)) + padding;
  }

  private _handleHit(): void {
    if (!this._isRunning) {
      return;
    }
    this._score += 1;
    this._moveTarget();
  }

  render() {
    const overlayText = this._timeLeft === 0
      ? "Time's up!"
      : 'Press Start to play';

    return html`
      <div class="mini-game">
        <div class="mini-game-header">
          <div class="mini-game-title">Gravity Clicker</div>
          <div class="mini-game-subtitle">Hit the comet before time runs out.</div>
        </div>
        <div class="mini-game-stats">
          <span>Score: ${this._score}</span>
          <span>Best: ${this._best}</span>
          <span>Time: ${this._timeLeft}s</span>
        </div>
        <div class="mini-game-board ${this._isRunning ? 'running' : ''}">
          <button
            class="mini-game-target"
            style="left: ${this._targetX}%; top: ${this._targetY}%;"
            ?disabled=${!this._isRunning}
            @click=${this._handleHit}
            aria-label="Comet"
          >★</button>
          ${this._isRunning ? nothing : html`
            <div class="mini-game-overlay">${overlayText}</div>
          `}
        </div>
        <div class="mini-game-actions">
          <button class="mini-game-button" @click=${this._startGame}>
            ${this._isRunning ? 'Restart' : 'Start'}
          </button>
        </div>
      </div>
    `;
  }
}
