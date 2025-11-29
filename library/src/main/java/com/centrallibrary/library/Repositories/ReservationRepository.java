package com.centrallibrary.library.Repositories;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.centrallibrary.library.models.Reservation;
public interface ReservationRepository extends JpaRepository<Reservation,Integer>{
	@Query(
	        value = "SELECT * FROM reservation WHERE members = :memberId",
	        nativeQuery = true
	    )
	List<Reservation> findByMemberID(@Param("memberId")Integer memberId);
	
	List<Reservation> findByMember_MemberID(Integer memberId);

    // for checking if a book is still reserved
    long countByBook_BookIdAndStatus(Integer bookId, String status);
}
