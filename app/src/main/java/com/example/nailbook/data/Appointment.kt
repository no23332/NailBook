package com.example.nailbook.data

import java.util.UUID

enum class NailService(val label: String) {
    CLASSIC_MANICURE("Classic Manicure"),
    NAIL_MAINTENANCE("Nail Maintenance"),
    GEL_X_NAIL_ART_LEVEL1("Gel X Nail Art Level 1"),
    GEL_X_NAIL_ART_LEVEL2("Gel X Nail Art Level 2"),
    GEL_X_NAIL_ART_LEVEL3("Gel X Nail Art Level 3"),
    GEL_X_NAIL_ART_CUSTOM("Gel X Nail Art Custom")
}

data class Appointment(
    val id: String = UUID.randomUUID().toString(),
    val clientName: String,
    val phone: String,
    val service: NailService,
    val date: String,
    val time: String,
    val notes: String = ""
)