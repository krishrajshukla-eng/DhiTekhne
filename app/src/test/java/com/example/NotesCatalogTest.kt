package com.example

import com.example.data.catalog.NotesCatalog
import org.junit.Assert.assertTrue
import org.junit.Test

class NotesCatalogTest {
    @Test fun engineeringFieldsAurBankingNotes() {
        assertTrue(NotesCatalog.engineering.size >= 6)
        assertTrue(NotesCatalog.engineering.all { it.points.size >= 3 })
        assertTrue(NotesCatalog.banking.points.size >= 5)
    }
}
