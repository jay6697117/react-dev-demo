import { useState, useCallback } from 'react';

// 自定义实现的 useReducer Hook
export function useCustomReducer<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S
): [S, (action: A) => void] {
  const [state, setState] = useState(initialState);

  const dispatch = useCallback((action: A) => {
    setState((currentState) => reducer(currentState, action));
  }, [reducer]);

  return [state, dispatch];
}

// 带日志功能的 useReducer
export function useReducerWithLogging<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
  name: string = 'useReducer'
): [S, (action: A) => void] {
  const [state, setState] = useState(initialState);

  const dispatch = useCallback((action: A) => {
    setState((currentState) => {
      console.group(`${name} - Action: ${(action as any).type || 'unknown'}`);
      console.log('Previous State:', currentState);
      console.log('Action:', action);
      
      const newState = reducer(currentState, action);
      
      console.log('Next State:', newState);
      console.groupEnd();
      
      return newState;
    });
  }, [reducer, name]);

  return [state, dispatch];
}

// 带验证功能的 useReducer
export function useReducerWithValidation<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
  validator: (state: S) => boolean
): [S, (action: A) => void] {
  const [state, setState] = useState(initialState);

  const dispatch = useCallback((action: A) => {
    setState((currentState) => {
      const newState = reducer(currentState, action);
      
      if (!validator(newState)) {
        console.error('State validation failed:', newState);
        throw new Error('State validation failed');
      }
      
      return newState;
    });
  }, [reducer, validator]);

  return [state, dispatch];
}
