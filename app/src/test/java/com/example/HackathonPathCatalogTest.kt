package com.example

import com.example.data.catalog.HackathonPathCatalog
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** Hackathon raasta: 5 charan, 15 kadam, id alag — pragati asal tick se. */
class HackathonPathCatalogTest {

    @Test
    fun path_hasFiveStagesAndFifteenUniqueSteps() {
        assertEquals(5, HackathonPathCatalog.stages.size)
        assertEquals(15, HackathonPathCatalog.totalSteps)
        assertEquals(15, HackathonPathCatalog.allStepIds.toSet().size)
        assertTrue(HackathonPathCatalog.stages.all { it.steps.isNotEmpty() })
    }

    @Test
    fun profitNotes_areHonestAndPresent() {
        assertTrue(HackathonPathCatalog.profitNotes.size >= 4)
        assertTrue(HackathonPathCatalog.profitNotes.all { it.isNotBlank() })
    }
}
