export function calculateAbv(
    originalGravity: number,
    finalGravity: number,
    multiplier: number = 131.25
): number {
    return (originalGravity - finalGravity) * multiplier;
}


export function calculateAttenuation(
    originalGravity: number,
    finalGravity: number
): number {
    return (
        ((originalGravity - finalGravity) /
            (originalGravity - 1)) *
        100
    );
}