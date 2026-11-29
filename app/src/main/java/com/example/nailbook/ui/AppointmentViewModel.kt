package com.example.nailbook.ui

import androidx.lifecycle.ViewModel
import com.example.nailbook.data.Appointment
import com.example.nailbook.data.AppointmentRepository

class AppointmentViewModel: ViewModel() {

    private val repository = AppointmentRepository()

    val appointments: List<Appointment>
        get() = repository.appointments

    fun getAppointment(id: String): Appointment? = repository.getById(id)

    fun addAppointment(appointment: Appointment) {
        repository.add(appointment)
    }

    fun updateAppointment(appointment: Appointment): Boolean {
        return repository.update(appointment)
    }

    fun deleteAppointment(id: String): Boolean {
        return repository.delete(id)
    }
}