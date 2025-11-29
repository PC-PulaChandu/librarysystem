package com.centrallibrary.library.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.repository.query.Param;

import com.centrallibrary.library.models.LoanDetailId;
import com.centrallibrary.library.models.LoanDetail;

public interface LoanDetailsRepository extends JpaRepository<LoanDetail, LoanDetailId>{

//	List<Loan> findByMemberMemberID(Integer memberId);
//	@Query("SELECT * from loan_detail WHERE loan.loanId = id")
//	List<Loan_Detail> findByLoanLoanID(Integer id);
	@Query(
	        value = "SELECT * FROM loan_detail WHERE loan_id = :loanId",
	        nativeQuery = true
	    )
	    List<LoanDetail> findByLoanId(@Param("loanId") Integer loanId);

}
