from typing_pattern_analysis import get_random_observation
import pandas as pd

df = pd.read_csv("calmlane_rl_typing_behavior_dataset.csv")

input_cols = [
    "avg_key_interval_ms",
    "backspace_rate",
    "long_pause_count",
    "movement_jitter",
    "stress_reduction"
]

actions = [
            "confronting AI message",
            "delegation of work",
            "micro-breaks suggestion",
            "smart AI based notification blocking"
        ]

# Normalize input features
df_norm = df.copy()
df_norm[input_cols] = (df_norm[input_cols] - df_norm[input_cols].mean()) / (df_norm[input_cols].std() + 1e-8)


def predictAction():
    from stable_baselines3 import PPO

    model = PPO.load("ppo_calmlane_5000_steps")

    # get one observation
    obs = get_random_observation(df_norm, input_cols)

    print(f"Observation:  {obs}")

    # model inference
    action, _ = model.predict(obs, deterministic=True)
    print(f"Predicted Action: {action}  {actions[action]}")



if __name__=="__main__":
    predictAction()


