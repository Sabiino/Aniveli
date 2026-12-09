export type Species = 'dog' | 'cat';
export type Pet = { id: string; ownerId: string; name: string; photoURL?: string; species: Species; breed?: string; gender?: string; birthDate?: string; estimatedAge?: string; weight?: number; size?: string; neutered?: boolean; observations?: string; createdAt?: unknown; updatedAt?: unknown };
export type RoutineCategory = 'Alimentação'|'Hidratação'|'Passeio'|'Higiene'|'Medicação'|'Outros cuidados';
export type Routine = { id: string; petId: string; ownerId: string; title: string; category: RoutineCategory; scheduledAt: string; status: 'pending'|'completed'; completedAt?: unknown; notes?: string; createdAt?: unknown; updatedAt?: unknown };
export type UserProfile = { uid: string; name: string; email: string; photoURL?: string; selectedPetId?: string; createdAt?: unknown; updatedAt?: unknown };
