package com.twelveaxes.model;

/** A compatibilidade do usuario com os dois lados de um conflito. */
public record ConflictResult(String id, ConflictSide left, ConflictSide right) {
}
