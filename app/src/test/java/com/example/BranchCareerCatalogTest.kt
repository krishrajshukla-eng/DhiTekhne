package com.example

import com.example.data.catalog.BranchCareerCatalog
import org.junit.Assert.assertTrue
import org.junit.Test

/** Har engineering branch ka career approach — AIML/AIFS samet. */
class BranchCareerCatalogTest {

    @Test
    fun aimlAndAifsBranchesExist() {
        val ids = BranchCareerCatalog.branches.map { it.id }
        assertTrue(ids.contains("aiml"))
        assertTrue(ids.contains("aifs"))
        assertTrue(BranchCareerCatalog.branches.any { it.branch.contains("AIML") })
        assertTrue(BranchCareerCatalog.branches.any { it.branch == "AIFS" })
    }

    @Test
    fun everyBranchHasRolesSkillsAndSteps() {
        assertTrue(BranchCareerCatalog.branches.size >= 10)
        assertTrue(BranchCareerCatalog.branches.all {
            it.branch.isNotBlank() && it.roles.isNotBlank() &&
                it.skills.isNotBlank() && it.approach.size >= 3
        })
        assertTrue(BranchCareerCatalog.branches.map { it.id }.distinct().size ==
            BranchCareerCatalog.branches.size)
    }
}
