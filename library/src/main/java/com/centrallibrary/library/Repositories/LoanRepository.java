package com.centrallibrary.library.Repositories;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.centrallibrary.library.models.Fine;
import com.centrallibrary.library.models.Loan;
public interface LoanRepository extends JpaRepository<Loan, Integer> {
	@Query("update Loan l set l.fine=fine where l.id=id")
	public boolean updateFine(Fine fine,int id);
	
	 List<Loan> findByReturnDateBefore(LocalDate date);

	    // for member dashboard:
	 @Query(
		        value = "SELECT * FROM loan WHERE members = :Id",
		        nativeQuery = true
		    )
	    List<Loan> findByMemberID(Integer Id);
	    List<Loan> findByReturnDateBeforeAndReturnedFalse(LocalDate date);
}
