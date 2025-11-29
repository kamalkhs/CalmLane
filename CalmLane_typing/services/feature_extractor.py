import numpy as np
import pandas as pd
import time

class FeatureExtractor:

    @staticmethod
    def extract_features(events):
        df = pd.DataFrame(events)

        features = {}

        # -------------------------------
        # Keyboard Features
        # -------------------------------
        key_df = df[df['event'] == 'keyboard']
        
        if len(key_df) > 0:
            gaps = key_df['gap_from_last_ms'].dropna()

            features['avg_key_interval'] = gaps.mean()
            features['median_key_interval'] = gaps.median()
            features['std_key_interval'] = gaps.std()

            features['typing_speed_wpm'] = (
                len(key_df) / 5 
                / ((key_df['timestamp'].max() - key_df['timestamp'].min()) + 1e-5) 
                * 60
            )

            features['pause_after_space_avg'] = key_df[key_df['key']=='space']['gap_from_last_ms'].mean()
            features['long_pause_count'] = (gaps > 700).sum()

            features['backspace_count'] = (key_df['key'] == 'backspace').sum()
            features['enter_count'] = (key_df['key'] == 'enter').sum()

        # -------------------------------
        # Mouse Features
        # -------------------------------
        mouse_df = df[df['event'] == 'mouse_move']

        if len(mouse_df) > 0:
            features['avg_mouse_speed'] = mouse_df['movement_delta'].mean()
            features['mouse_idle_time'] = mouse_df['idle_time_ms'].dropna().mean()
            features['movement_jitter'] = mouse_df['movement_delta'].std()

        return features
