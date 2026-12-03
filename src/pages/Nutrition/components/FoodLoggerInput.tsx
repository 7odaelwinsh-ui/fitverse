import { useMemo, useState, type FormEvent } from 'react';
import { Minus, Plus, Search, Sparkles, Trash2, Utensils } from 'lucide-react';
import { foodCategories, foodDatabase, quickLogExamples } from '../../../data/foods';
import {
  buildParsedMatch,
  parseFoodInput,
  searchFoodSuggestions,
} from '../../../services/nutritionService';
import type { FoodCategory, FoodItem, LoggedFoodEntry, ParsedFoodMatch } from '../../../types/nutrition';

interface FoodLoggerInputProps {
  entries: LoggedFoodEntry[];
  onLogMatch: (match: ParsedFoodMatch) => void;
  onUpdateQuantity: (id: string, nextQuantity: number) => void;
  onRemoveEntry: (id: string) => void;
  onClearDay: () => void;
}

export function FoodLoggerInput({
  entries,
  onLogMatch,
  onUpdateQuantity,
  onRemoveEntry,
  onClearDay,
}: FoodLoggerInputProps) {
  const [input, setInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FoodCategory>('All');
  const [feedbackError, setFeedbackError] = useState('');

  const liveMatch = useMemo(() => parseFoodInput(input), [input]);

  const suggestions = useMemo(() => {
    if (!input.trim()) return [];
    return searchFoodSuggestions(input, 5);
  }, [input]);

  const browseFoods = useMemo(() => {
    const query = input.trim().toLowerCase();
    return foodDatabase.filter((food) => {
      const catOk = selectedCategory === 'All' || food.category === selectedCategory;
      if (!catOk) return false;
      if (!query) return true;
      return (
        food.name.toLowerCase().includes(query) ||
        (food.aliases ?? []).some((alias) => alias.toLowerCase().includes(query))
      );
    });
  }, [input, selectedCategory]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const match = parseFoodInput(input);
    if (!match) {
      setFeedbackError(
        'No exact food match found yet. Try "2 slices of pizza", "150g chicken breast", or pick from the food list below.',
      );
      return;
    }
    onLogMatch(match);
    setInput('');
    setFeedbackError('');
  };

  const handleQuickExample = (example: string) => {
    const match = parseFoodInput(example);
    if (match) {
      onLogMatch(match);
      setFeedbackError('');
    } else {
      setInput(example);
    }
  };

  const handleQuickAddFood = (food: FoodItem) => {
    onLogMatch(buildParsedMatch(food, 1));
    setFeedbackError('');
  };

  return (
    <section className="panel food-logger-panel" aria-labelledby="food-logger-heading">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">03 / WHAT DID YOU EAT?</span>
          <h2 id="food-logger-heading">Smart meal &amp; portion logger.</h2>
        </div>
        <span className="calc-dataset-badge">{foodDatabase.length} FOODS INDEXED</span>
      </div>

      <p className="food-logger-lede">
        Type natural portions like <em>&ldquo;2 slices of pizza&rdquo;</em>,{' '}
        <em>&ldquo;150g grilled chicken breast&rdquo;</em>, or <em>&ldquo;1 shawarma wrap&rdquo;</em>{' '}
        — or quick-pick below.
      </p>

      <form className="food-logger-form" onSubmit={handleSubmit}>
        <label className="food-input-wrap" htmlFor="food-smart-input">
          <Search size={17} aria-hidden="true" />
          <input
            id="food-smart-input"
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              if (feedbackError) setFeedbackError('');
            }}
            placeholder='Try "150g grilled chicken breast" or "2 boiled eggs"'
            aria-label="What did you eat?"
            autoComplete="off"
          />
        </label>
        <button className="button food-add-btn" type="submit">
          <Plus size={16} aria-hidden="true" /> Add food
        </button>
      </form>

      {liveMatch && (
        <div className="food-live-preview" aria-live="polite">
          <div>
            <span className="eyebrow">
              <Sparkles size={12} aria-hidden="true" /> DETECTED PORTION
            </span>
            <strong>
              {liveMatch.food.name} · {liveMatch.servingSummary}
            </strong>
          </div>
          <span className="food-preview-macros">
            {liveMatch.calories} kcal · {liveMatch.protein}g P · {liveMatch.carbs}g C ·{' '}
            {liveMatch.fats}g F
          </span>
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="food-autocomplete" role="listbox" aria-label="Food suggestions">
          {suggestions.map((food) => (
            <button
              key={food.id}
              type="button"
              className="food-suggestion-row"
              onClick={() => {
                const parsed = parseFoodInput(input);
                if (parsed && parsed.food.id === food.id) {
                  onLogMatch(parsed);
                } else {
                  onLogMatch(buildParsedMatch(food, 1));
                }
                setInput('');
                setFeedbackError('');
              }}
            >
              <span>
                <strong>{food.name}</strong>
                <small>
                  {food.category} · {food.servingLabel}
                </small>
              </span>
              <span className="food-suggestion-kcal">{food.calories} kcal</span>
            </button>
          ))}
        </div>
      )}

      {feedbackError && (
        <p className="food-error-msg" role="alert">
          {feedbackError}
        </p>
      )}

      <div className="food-quick-row">
        <span className="food-quick-label">Quick log:</span>
        <div className="food-quick-chips">
          {quickLogExamples.map((example) => (
            <button
              key={example}
              type="button"
              className="food-quick-chip"
              onClick={() => handleQuickExample(example)}
            >
              + {example}
            </button>
          ))}
        </div>
      </div>

      <div className="food-log-section">
        <div className="food-log-head">
          <h3>Today&apos;s food log ({entries.length})</h3>
          {entries.length > 0 && (
            <button type="button" className="text-link food-clear-btn" onClick={onClearDay}>
              Clear today
            </button>
          )}
        </div>

        {entries.length === 0 ? (
          <div className="food-empty-log">
            <Utensils size={20} aria-hidden="true" />
            <p>Nothing logged yet today. Add a food above or pick from a suggested healthy meal.</p>
          </div>
        ) : (
          <ul className="food-log-list">
            {entries.map((entry) => (
              <li key={entry.id} className="food-log-item">
                <div className="food-log-info">
                  <strong>{entry.name}</strong>
                  <span>
                    {entry.servingSummary} · {entry.calories} kcal ({entry.protein}g P ·{' '}
                    {entry.carbs}g C · {entry.fats}g F)
                  </span>
                </div>

                <div className="food-log-controls">
                  <div className="food-qty-stepper">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${entry.name}`}
                      onClick={() => onUpdateQuantity(entry.id, entry.quantity - 0.5)}
                      disabled={entry.quantity <= 0.5}
                    >
                      <Minus size={13} />
                    </button>
                    <span>{entry.quantity}×</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${entry.name}`}
                      onClick={() => onUpdateQuantity(entry.id, entry.quantity + 0.5)}
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="food-remove-btn"
                    aria-label={`Remove ${entry.name} from today's log`}
                    onClick={() => onRemoveEntry(entry.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="food-browser-section">
        <div className="food-browser-head">
          <h3>Browse food library</h3>
          <div className="food-category-pills" role="group" aria-label="Filter foods by category">
            {foodCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category ? 'filter-pill selected' : 'filter-pill'
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="food-library-grid">
          {browseFoods.slice(0, 9).map((food) => (
            <div key={food.id} className="food-library-card">
              <div>
                <span className="food-library-cat">{food.category}</span>
                <h4>{food.name}</h4>
                <p>
                  {food.servingLabel} · {food.calories} kcal · {food.protein}g P
                </p>
              </div>
              <button
                type="button"
                className="food-library-add"
                onClick={() => handleQuickAddFood(food)}
                aria-label={`Log 1 serving of ${food.name}`}
              >
                <Plus size={15} /> Log
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
