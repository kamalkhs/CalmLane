import numpy as np
import pandas as pd
import random


obs_cols = [
    "avg_key_interval_ms",
    "backspace_rate",
    "long_pause_count",
    "movement_jitter",
    "stress_reduction"
]

def get_random_observation(df, obs_cols):
    """
    Returns one random observation (normalized or raw) 
    as a numpy array for RL inference.
    """
    row = df.sample(1).iloc[0]     # random row
    obs = np.array(row[obs_cols], dtype=np.float32)
    return obs






