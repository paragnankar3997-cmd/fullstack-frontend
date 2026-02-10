# Full Stack Frontend - React + Vite

Modern React frontend application with TypeScript, black & white monochrome design, and full CRUD functionality.

## 🚀 Tech Stack

- **React** with **TypeScript**
- **Vite** for fast development
- **Axios** for API calls
- Modern CSS with black & white design system

## 🎨 Features

- ✅ Black and white monochrome theme
- ✅ Glassmorphism effects
- ✅ Smooth animations and transitions
- ✅ Premium typography (Inter font)
- ✅ Responsive layout
- ✅ Full CRUD operations
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states

## 🛠️ Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set your backend API URL:
   ```
   VITE_API_URL=http://localhost:8080/api
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**: Visit `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## 🌐 Deployment (Vercel)

1. Push this repository to GitHub
2. Import to Vercel
3. Set environment variable:
   - `VITE_API_URL`: Your backend URL + `/api`
4. Deploy!

Vercel will auto-detect Vite and configure everything.

## 🔗 Backend Repository

This frontend connects to a Spring Boot backend. See the backend repository for API documentation.

## 📝 License

MIT
