from transformers import pipeline

# Emotion detection model
emotion_classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    return_all_scores=True
)

text = input("Enter text: ")

results = emotion_classifier(text)

print("\nEmotion Scores:")
for emotion in results[0]:
    print(f"{emotion['label']} : {emotion['score']:.3f}")