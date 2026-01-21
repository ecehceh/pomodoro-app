# --- Tahap 1: Install Dependencies ---
FROM node:18-alpine AS deps
WORKDIR /app
# Copy package files
COPY package.json package-lock.json* ./
# Install dependencies (ci lebih cepat & stabil daripada install)
RUN npm ci

# --- Tahap 2: Build Aplikasi ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client (Wajib agar database terbaca)
RUN npx prisma generate

# Build Next.js (akan menghasilkan folder .next/standalone)
RUN npm run build

# --- Tahap 3: Production Runner (Image Akhir) ---
FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

# Buat user non-root demi keamanan
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy file public (aset gambar/favicon)
COPY --from=builder /app/public ./public

# Copy hasil build standalone (fitur Next.js untuk Docker)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copy Prisma schema dan database SQLite
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

# Berikan izin tulis ke folder prisma agar SQLite bisa di-update
RUN chmod -R 777 /app/prisma

USER nextjs

EXPOSE 3000
ENV PORT 3000
# Set Hostname ke 0.0.0.0 agar bisa diakses dari luar container
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]