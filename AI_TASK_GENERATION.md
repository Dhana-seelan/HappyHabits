# 🤖 AI Task Generation Feature

## Overview
The AI Task Generation feature uses Hugging Face's Mistral AI model to create personalized daily habit tasks based on the user's current mood score.

## How It Works

### 1. **User Mood Detection**
- The system retrieves the user's latest mood entry from the database
- Mood scores range from 1-10
- Mood notes (if provided) are included for better context

### 2. **Mood-Based Task Categories**

#### Low Mood (1-3/10)
- **Focus**: Gentle self-care and calming activities
- **Categories**: Mindfulness, Wellness
- **Difficulty**: Very easy and comforting
- **Examples**: 
  - Gentle breathing exercises
  - Listening to calming music
  - Taking a warm bath

#### Moderate Mood (4-6/10)
- **Focus**: Balanced mix of activities
- **Categories**: Mindfulness, Wellness, Learning
- **Difficulty**: Moderate, achievable
- **Examples**:
  - 10-minute meditation
  - Reading an article
  - Light exercise

#### High Mood (7-10/10)
- **Focus**: Energizing, social, and impactful activities
- **Categories**: Social, Learning, Eco
- **Difficulty**: Challenging and rewarding
- **Examples**:
  - Connect with friends
  - Start a new learning project
  - Volunteer for eco mission

### 3. **AI Prompt Engineering**
The system crafts a detailed prompt that includes:
- Current mood score and description
- Recent completed tasks (to avoid repetition)
- User preferences and interests
- Mood-appropriate guidance
- Task difficulty level

### 4. **Task Generation**
- AI generates exactly 3 personalized tasks
- Each task includes:
  - Title (clear, action-oriented)
  - Description (50-100 characters)
  - Category (mindfulness, social, learning, eco, wellness)
  - Icon (Font Awesome class)
  - Coin reward (10-25)
  - Experience reward (10-20)

### 5. **Validation**
Tasks are validated to ensure:
- All required fields are present
- Categories are valid
- Icons use Font Awesome format
- Rewards are within acceptable ranges
- Content is appropriate

### 6. **Database Storage**
Valid tasks are automatically saved to the tasks table and become immediately available to the user.

## Usage

### For Users:
1. **Update Your Mood**:
   - Go to the Mood Tracker page
   - Log your current mood (1-10)
   - Add optional notes about how you're feeling

2. **Generate AI Tasks**:
   - Go to the Tasks page
   - Click the "🤖 AI Tasks" button
   - Wait for the AI to generate personalized tasks (10-30 seconds)
   - View your new tasks in a modal popup
   - Reload the page to see them in your task list

3. **Complete Tasks**:
   - Tasks appear alongside your regular tasks
   - Complete them to earn coins and XP
   - Build healthy habits based on your emotional state

## Technical Details

### API Configuration
- **Model**: `mistralai/Mistral-7B-Instruct-v0.2`
- **Provider**: Hugging Face Inference API
- **Token**: Stored in `.env` file as `HF_TOKEN`
- **Timeout**: 30 seconds
- **Temperature**: 0.8 (balanced creativity)
- **Max Tokens**: 1000

### Files Modified
1. **app.py**
   - `/generate_ai_tasks` endpoint
   - Mood retrieval logic
   - Task validation
   - Database integration

2. **templates/tasks.html**
   - AI Tasks button
   - Generation modal
   - JavaScript function
   - Success/error handling

3. **requirements.txt**
   - Added `python-dotenv`
   - Added `Flask-CORS`

### Database Tables Used
- `mood_entries`: Retrieves user's latest mood
- `user_tasks`: Gets recently completed tasks
- `tasks`: Stores generated tasks
- `users`: Gets user information

## Setup Instructions

### 1. Get Hugging Face Token
```
1. Visit https://huggingface.co/settings/tokens
2. Create a new token (read access is sufficient)
3. Copy the token
```

### 2. Configure Environment
```bash
# Edit .env file
HF_TOKEN=your_token_here
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Test the Feature
```bash
# Run the Flask app
python app.py

# Navigate to http://localhost:5000/tasks
# Click "AI Tasks" button
```

## Troubleshooting

### "Hugging Face API token not configured"
- Check that `.env` file exists
- Verify `HF_TOKEN` is set correctly
- Ensure `python-dotenv` is installed

### "Failed to connect to AI service"
- Check internet connection
- Verify Hugging Face API is accessible
- Check if the model is available (sometimes models are temporarily unavailable)
- Try increasing the timeout in the API call

### "No valid tasks were generated"
- The AI might have generated invalid JSON
- Try again (the AI is probabilistic)
- Check the console logs for validation errors
- Consider adjusting the prompt or temperature

### Tasks don't match mood
- Ensure mood is logged recently (within last few hours)
- Check that mood_score is being passed correctly
- Review the prompt engineering in app.py

## Future Enhancements

### Planned Features:
1. **More Context**:
   - Use user's task completion history
   - Consider time of day
   - Factor in weather or season

2. **Custom Preferences**:
   - User-selected interests
   - Favorite task categories
   - Difficulty preferences

3. **Learning Over Time**:
   - Track which AI-generated tasks get completed
   - Improve recommendations based on completion rates
   - Personalize prompts based on user patterns

4. **Multiple AI Models**:
   - Support for GPT-4 (OpenAI)
   - Support for Claude (Anthropic)
   - Fallback between models

5. **Batch Generation**:
   - Generate full week of tasks
   - Create morning/evening task sets
   - Theme-based task collections

## Best Practices

### For Users:
- ✅ Log your mood regularly for better recommendations
- ✅ Complete AI-generated tasks to help improve the system
- ✅ Provide feedback on task quality
- ✅ Generate new tasks when your mood changes

### For Developers:
- ✅ Monitor API usage and costs
- ✅ Cache frequent requests
- ✅ Validate all AI responses
- ✅ Handle API errors gracefully
- ✅ Test with various mood scores
- ✅ Review generated tasks for quality

## Performance

### Typical Response Times:
- Mood retrieval: <50ms
- AI generation: 5-20 seconds
- Task validation: <10ms
- Database insertion: <50ms
- **Total**: 5-25 seconds

### API Costs:
- Hugging Face Inference API is free for most models
- Rate limits apply (check Hugging Face documentation)
- Consider implementing caching for frequent users

## Security Considerations

1. **API Token Security**:
   - Never commit `.env` file to git
   - Use environment variables in production
   - Rotate tokens regularly

2. **Input Validation**:
   - All task fields are validated
   - Categories are restricted to allowed values
   - Rewards have min/max limits

3. **Rate Limiting**:
   - Consider implementing per-user rate limits
   - Prevent API abuse
   - Monitor unusual usage patterns

## Support

For issues or questions:
1. Check console logs for detailed error messages
2. Review this documentation
3. Test with different mood scores
4. Ensure all dependencies are installed
5. Verify API token is valid

## Version History

### v1.0.0 (Current)
- Initial implementation
- Mood-based task generation
- Basic validation
- Modal UI for generated tasks
- Support for Hugging Face Mistral model

---

**Note**: This feature requires an active internet connection and a valid Hugging Face API token. The AI model may occasionally generate tasks that need refinement - this is normal for AI systems.
