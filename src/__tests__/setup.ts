import "@testing-library/jest-dom";
import { vi } from "vitest";

const mockIcon = () => null;

vi.mock("@mui/icons-material/Visibility", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Close", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Email", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Phone", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/LocationOn", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Business", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Add", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Edit", () => ({ default: mockIcon }));
vi.mock("@mui/icons-material/Delete", () => ({ default: mockIcon }));
