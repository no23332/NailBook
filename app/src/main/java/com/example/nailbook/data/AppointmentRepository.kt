package com.example.nailbook.data

import androidx.compose.runtime.mutableStateListOf

class AppointmentRepository {

    private val _appointments = mutableStateListOf(
        Appointment(
            clientName = "Ana Ionescu",
            phone = "0700000001",
            service = NailService.GEL_X_NAIL_ART_LEVEL3,
            date = "10.11.2026",
            time = "10:00",
            notes = "Prefers pastel colors"
        ),
        Appointment(
            clientName = "Maria Popa",
            phone = "0700000002",
            service = NailService.CLASSIC_MANICURE,
            date = "11.11.2026",
            time = "14:30"
        )
    )

    val appointments: List<Appointment>
        get() = _appointments

    fun getById(id: String): Appointment? {
        return _appointments.find { it.id == id }
    }

    fun add(appointment: Appointment) {
        _appointments.add(appointment)
    }

    fun update(updated: Appointment): Boolean {
        val index = _appointments.indexOfFirst { it.id == updated.id }
        if (index == -1) return false
        _appointments[index] = updated
        return true
    }

    fun delete(id: String): Boolean {
        return _appointments.removeAll { it.id == id }
    }
}