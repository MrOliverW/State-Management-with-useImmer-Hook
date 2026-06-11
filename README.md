# React State Management with useImmer

A standalone React application configured with Vite that demonstrates how to efficiently manage deeply nested state architectures using the `useImmer` hook. 

---

## 🚀 Overview

In standard React development, updating deeply nested objects or state arrays forces developers to write verbose, complex spread operations (`...`) to maintain strict immutability. 

This project utilizes the **`useImmer`** hook—a powerful tool that streamlines state management by allowing developers to work with a temporary proxy state ("the draft"). It allows for clean, direct-style mutations while guaranteeing the immutable state changes required by React are executed flawlessly under the hood.

### Key Features
* **Simplified State Architecture:** Consolidates multiple form properties into a single cleanly organized user profile object.
* **Direct-Style Mutations:** Eliminates error-prone code patterns like `setUserProfile({ ...userProfile, contactDetails: { ... } })`.
* **Real-Time Synchronization:** Implements controlled form inputs coupled with a glowing green live state logger to instantly visualize changes.

---

## ⚙️ Tech Stack & Dependencies

* **Framework:** React 18+ (via Vite)
* **State Utility:** `immer` & `use-immer`
* **Development Server:** Hot Module Replacement (HMR) via WebSockets

---

## 🛠️ Installation & Setup

Follow these steps to initialize the standalone instance and launch your local development server:

### 1. Install Project Dependencies
Run the standard installer to download all framework packages, followed by the required Immer state utilities:
```bash
npm install
npm install immer use-immer